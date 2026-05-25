const albums=[
 "Whole Lotta Red  (2020)","Die Lit  (2018)","Playboi Carti (2017)","PLAYBOIFRE$H (2016)","death in tune (2015)","Young Mi$fit (2012)","THC: The High Chronical$ (2011)"
];
function getRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
 const el = document.getElementById('text');

  el.addEventListener('mouseenter', () => {
    el.textContent = 'Ты навёл!';
  });

  el.addEventListener('mouseleave', () => {
    el.textContent = 'Наведи на меня';
  });

  
 const button=document.getElementById(`btn`);
 const result=document.getElementById(`result`);

 button.addEventListener('click', function() {
 const randomIndex = Math.floor(Math.random() * albums.length);
 result.textContent = `Твой любимый альбом: ${albums[randomIndex]}`;
 });
 

 