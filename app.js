// Preserve previously shared links to corresponding reports.
const reports = ["monthly","attribution","touchpoints","daily","voc","review","sku","sku-uk","sku-de","mix","calendar","funnel","partners"];
function openReport() {
  const id = location.hash.slice(1);
  if (reports.includes(id)) location.replace('originals/' + id + '.html');
  if (id === 'voice') location.replace('originals/voc.html');
}
window.addEventListener('hashchange',openReport);
openReport();
