const getCurrentDate = () => {
  const now = new Date();
  return now.toISOString().split('T')[0];
};

const getPastDate = (daysAgo) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString().split('T')[0];
};

module.exports = { getCurrentDate, getPastDate };