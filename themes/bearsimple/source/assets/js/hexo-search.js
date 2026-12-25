(function () {
  var searchData = null;
  var loading = false;

  function fetchSearchData(callback) {
    if (searchData !== null) {
      callback(searchData);
      return;
    }
    if (loading) return;
    loading = true;
    var searchUrl = (window.setting && window.setting.searchUrl) || '/search.json';
    fetch(searchUrl)
      .then(function (res) {
        if (!res.ok) throw new Error('Failed to load search index');
        return res.json();
      })
      .then(function (data) {
        searchData = Array.isArray(data) ? data : [];
        loading = false;
        callback(searchData);
      })
      .catch(function () {
        searchData = [];
        loading = false;
        callback(searchData);
      });
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function stripHtml(str) {
    return String(str || '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function bindSearchBox(inputEl) {
    if (!inputEl) return;
    var container = inputEl.closest('.ui.category.search') || inputEl.parentElement;
    if (!container) return;

    var dropdown = document.createElement('div');
    dropdown.className = 'bs-search-results';
    container.appendChild(dropdown);

    function renderResults(query) {
      var q = query.trim().toLowerCase();
      if (!q) {
        dropdown.classList.remove('open');
        dropdown.innerHTML = '';
        return;
      }

      fetchSearchData(function (items) {
        var matches = [];
        for (var i = 0; i < items.length; i++) {
          var item = items[i];
          var title = item.title || '无标题';
          var content = stripHtml(item.content || '');
          var titleIdx = title.toLowerCase().indexOf(q);
          var contentIdx = content.toLowerCase().indexOf(q);
          if (titleIdx !== -1 || contentIdx !== -1) {
            var start = contentIdx > 20 ? contentIdx - 20 : 0;
            var snippet = content.slice(start, start + 90);
            if (start > 0) snippet = '...' + snippet;
            if (start + 90 < content.length) snippet += '...';
            matches.push({
              title: title,
              url: item.url,
              snippet: snippet
            });
            if (matches.length >= 8) break;
          }
        }

        if (matches.length === 0) {
          dropdown.innerHTML = '<div class="bs-search-empty">未找到与「' + escapeHtml(query) + '」相关的文章</div>';
        } else {
          dropdown.innerHTML = matches
            .map(function (m) {
              return (
                '<a class="bs-search-item" href="' + escapeHtml(m.url) + '">' +
                '<div class="bs-search-item-title">' + escapeHtml(m.title) + '</div>' +
                '<div class="bs-search-item-snippet">' + escapeHtml(m.snippet) + '</div>' +
                '</a>'
              );
            })
            .join('');
        }
        dropdown.classList.add('open');
      });
    }

    inputEl.addEventListener('input', function () {
      renderResults(inputEl.value);
    });

    inputEl.addEventListener('focus', function () {
      if (inputEl.value.trim()) {
        renderResults(inputEl.value);
      }
    });

    var form = inputEl.closest('form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        renderResults(inputEl.value);
      });
    }

    document.addEventListener('click', function (e) {
      if (!container.contains(e.target)) {
        dropdown.classList.remove('open');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    bindSearchBox(document.getElementById('pcsearch'));
    bindSearchBox(document.getElementById('sidebarsearch'));
  });
})();
