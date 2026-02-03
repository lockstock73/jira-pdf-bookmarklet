/**
 * Jira Cloud PDF Export Bookmarklet
 * Exports the current Jira issue to PDF via print dialog
 * Works on *.atlassian.net (Jira Cloud new UI)
 */
(function() {
  // Verify we're on Jira Cloud
  if (!location.hostname.includes('atlassian.net')) {
    return alert('Only works on Jira Cloud');
  }

  // Find issue content (left column only - excludes sidebar)
  var el = document.querySelector(
    '[data-testid="issue.views.issue-details.issue-layout.left-most-column"]'
  );
  if (!el) {
    el = document.querySelector(
      '[data-testid="issue.views.issue-details.issue-layout.container-left"]'
    );
  }
  if (!el) {
    return alert('Could not find Jira issue content.');
  }

  // Clone content into temp container
  var temp = document.createElement('div');
  temp.id = 'jira-pdf-export';
  temp.appendChild(el.cloneNode(true));

  // Inject print styles
  var style = document.createElement('style');
  style.textContent = [
    '@media print {',
    '  body > * { display: none !important; }',
    '  #jira-pdf-export {',
    '    display: block !important;',
    '    width: 100%;',
    '    max-width: 800px;',
    '    padding: 20px;',
    '  }',
    '  #jira-pdf-export img { max-width: 100%; height: auto; }',
    '  #jira-pdf-export [data-testid*="sticky"] { display: none !important; }',
    '  #jira-pdf-export [data-testid*="toolbar"] { display: none !important; }',
    '}'
  ].join('\n');

  document.head.appendChild(style);
  document.body.appendChild(temp);

  // Trigger print dialog
  print();

  // Cleanup after print dialog closes
  setTimeout(function() {
    document.head.removeChild(style);
    document.body.removeChild(temp);
  }, 1000);
})();
