
// CatWash Dashboard scripts (uses Chart.js)
document.addEventListener('DOMContentLoaded', function(){
  // Revenue chart (line) - if exists
  const revCtx = document.getElementById('revChart');
  if(revCtx){
    new Chart(revCtx.getContext('2d'),{
      type:'line',
      data:{
        labels:['16 Oct','17 Oct','18 Oct','19 Oct','20 Oct','21 Oct','22 Oct'],
        datasets:[{
          label:'Revenue (THB)',
          data:[2850,3100,4200,3800,4500,3900,4700],
          borderWidth:3,
          tension:0.3,
          fill:true,
          backgroundColor: 'rgba(108,92,231,0.12)',
          borderColor: 'rgba(108,92,231,1)',
          pointBackgroundColor: '#fff'
        }]
      },
      options:{responsive:true, plugins:{legend:{display:false}}}
    });
  }

  // Orders per branch (bar)
  const branchCtx = document.getElementById('branchChart');
  if(branchCtx){
    new Chart(branchCtx.getContext('2d'),{
      type:'bar',
      data:{
        labels:['บางกรวย','บางบัวทอง','เวตเกตบางใหญ่'],
        datasets:[{
          label:'Orders',
          data:[120,95,140],
          borderRadius:8,
          backgroundColor:['#6c5ce7','#fd79a8','#00b894']
        }]
      },
      options:{responsive:true, plugins:{legend:{display:false}}}
    });
  }

  // Service mix (doughnut)
  const serviceCtx = document.getElementById('serviceChart');
  if(serviceCtx){
    new Chart(serviceCtx.getContext('2d'),{
      type:'doughnut',
      data:{
        labels:['ซักรีด','ซักแห้ง','รับส่งด่วน','ซักผ้านวม'],
        datasets:[{
          data:[45,20,20,15],
          backgroundColor:['#0984e3','#6c5ce7','#fd79a8','#00b894']
        }]
      },
      options:{responsive:true, plugins:{legend:{position:'right'}}}
    });
  }
});
