// So sánh theo hạn, việc chưa có hạn ở cuối; cùng hạn thì số việc nhỏ trước.
function compareByDue(a, b) {
  if (!a.due_date && b.due_date) return 1;
  if (a.due_date && !b.due_date) return -1;
  return (a.due_date || '').localeCompare(b.due_date || '') || a.id - b.id;
}

// Chỉ nhận đúng các giá trị đã duyệt trong spec.
function parseSort(value) {
  if (value === 'due_date') return { key: 'due_date', desc: false };
  if (value === '-due_date') return { key: 'due_date', desc: true };
  if (value === 'title') return { key: 'title', desc: false };
  return null;
}

// So sánh theo bảng chữ cái tiếng Việt; cùng tên thì số việc nhỏ trước.
function compareByTitle(a, b) {
  return a.title.localeCompare(b.title, 'vi') || a.id - b.id;
}

module.exports = { compareByDue, parseSort, compareByTitle };
