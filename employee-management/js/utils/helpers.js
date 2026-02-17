export function exportJSON(data) {
  const blob = new Blob(
    [JSON.stringify(data, null, 2)],
    { type: 'application/json' }
  );

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'employees.json';
  a.click();

  URL.revokeObjectURL(url);
}

export function exportCSV(data) {
  if (!data.length) return;

  const headers = Object.keys(data[0]);

  const csvRows = [
    headers.join(','), 
    ...data.map(row =>
      headers.map(field =>
        `"${row[field] ?? ''}"`
      ).join(',')
    )
  ];

  const blob = new Blob(
    [csvRows.join('\n')],
    { type: 'text/csv' }
  );

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'employees.csv';
  a.click();

  URL.revokeObjectURL(url);
}



