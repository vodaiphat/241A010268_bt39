const movies = [
 {id:1,title:"Dune: Part Two",year:2024,genres:["Hành động","Khoa học viễn tưởng"],poster:"images/movie1.jpg",director:"Denis Villeneuve",cast:"Timothée Chalamet, Zendaya, Rebecca Ferguson",description:"Paul Atreides tiếp tục hành trình tại hành tinh Arrakis, hợp sức cùng Chani và người Fremen để đối mặt với những thử thách định mệnh."},
 {id:2,title:"Interstellar",year:2014,genres:["Khoa học viễn tưởng","Chính kịch"],poster:"images/movie2.jpg",director:"Christopher Nolan",cast:"Matthew McConaughey, Anne Hathaway, Jessica Chastain",description:"Một nhóm nhà du hành vượt qua giới hạn không-thời gian để tìm kiếm nơi ở mới cho nhân loại, trong khi tình thân trở thành sợi dây kết nối."},
 {id:3,title:"Your Name",year:2016,genres:["Hoạt hình","Tình cảm"],poster:"images/movie3.jpg",director:"Makoto Shinkai",cast:"Ryunosuke Kamiki, Mone Kamishiraishi",description:"Hai học sinh xa lạ bất ngờ hoán đổi cơ thể và dần tìm cách gặp nhau, mở ra câu chuyện cảm động về ký ức và định mệnh."},
 {id:4,title:"The Batman",year:2022,genres:["Hành động","Bí ẩn"],poster:"images/movie4.jpg",director:"Matt Reeves",cast:"Robert Pattinson, Zoë Kravitz, Paul Dano",description:"Trong năm thứ hai chiến đấu chống tội phạm, Batman lần theo những manh mối bí ẩn dẫn đến một âm mưu đen tối tại Gotham."},
 {id:5,title:"Coco",year:2017,genres:["Hoạt hình","Phiêu lưu"],poster:"images/movie5.jpg",director:"Lee Unkrich",cast:"Anthony Gonzalez, Gael García Bernal",description:"Cậu bé Miguel bước vào Vùng đất Người chết đầy màu sắc để khám phá bí mật gia đình và theo đuổi tình yêu âm nhạc."},
 {id:6,title:"Inception",year:2010,genres:["Khoa học viễn tưởng","Hành động"],poster:"images/movie6.jpg",director:"Christopher Nolan",cast:"Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page",description:"Một chuyên gia xâm nhập giấc mơ nhận nhiệm vụ gieo một ý tưởng vào tiềm thức, nơi ranh giới giữa thực tại và mộng tưởng trở nên mong manh."},
 {id:7,title:"Parasite",year:2019,genres:["Tâm lý","Chính kịch","Hài"],poster:"images/movie7.jpg",director:"Bong Joon-ho",cast:"Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong",description:"Một gia đình khó khăn từng bước bước vào cuộc sống của gia đình giàu có, kéo theo những biến cố bất ngờ và căng thẳng."},
 {id:8,title:"The Conjuring",year:2013,genres:["Kinh dị","Bí ẩn"],poster:"images/movie8.jpg",director:"James Wan",cast:"Vera Farmiga, Patrick Wilson, Lili Taylor",description:"Hai nhà điều tra hiện tượng siêu nhiên đến hỗ trợ một gia đình đang bị quấy nhiễu bởi những sự kiện đáng sợ trong căn nhà mới."},
 {id:9,title:"Spider-Man: Across the Spider-Verse",year:2023,genres:["Hoạt hình","Hành động","Phiêu lưu"],poster:"images/movie9.jpg",director:"Joaquim Dos Santos, Kemp Powers, Justin K. Thompson",cast:"Shameik Moore, Hailee Steinfeld, Brian Tyree Henry",description:"Miles Morales gặp lại những Người Nhện từ nhiều vũ trụ và phải đưa ra lựa chọn để bảo vệ những người mình yêu thương."},
 {id:10,title:"The Shawshank Redemption",year:1994,genres:["Chính kịch"],poster:"images/movie10.jpg",director:"Frank Darabont",cast:"Tim Robbins, Morgan Freeman, Bob Gunton",description:"Tình bạn và hy vọng giúp một người tù giữ vững tinh thần qua nhiều năm tháng tại nhà tù Shawshank."},
 {id:11,title:"Inside Out 2",year:2024,genres:["Hoạt hình","Hài"],poster:"images/movie11.jpg",director:"Kelsey Mann",cast:"Amy Poehler, Maya Hawke, Kensington Tallman",description:"Khi Riley bước vào tuổi thiếu niên, trung tâm điều khiển cảm xúc xuất hiện những cảm xúc mới và khiến mọi thứ đảo lộn."},
 {id:12,title:"Knives Out",year:2019,genres:["Bí ẩn","Hài"],poster:"images/movie12.jpg",director:"Rian Johnson",cast:"Daniel Craig, Ana de Armas, Chris Evans",description:"Thám tử Benoit Blanc điều tra cái chết bí ẩn của một tiểu thuyết gia nổi tiếng, nơi mỗi thành viên gia đình đều có bí mật riêng."}
];
const movieGrid=document.getElementById('movieGrid');
const genreFilters=document.getElementById('genreFilters');
const searchInput=document.getElementById('searchInput');
const resultCount=document.getElementById('resultCount');
const emptyState=document.getElementById('emptyState');
const modal=document.getElementById('movieModal');
let selectedGenres=[];
let searchTerm='';

function createGenreFilters(){
 const genres=[...new Set(movies.flatMap(movie=>movie.genres))].sort((a,b)=>a.localeCompare(b,'vi'));
 genreFilters.innerHTML=genres.map(genre=>`<label class="genre-option"><input type="checkbox" value="${genre}"><span>${genre}</span></label>`).join('');
 genreFilters.querySelectorAll('input').forEach(input=>input.addEventListener('change',()=>{
  selectedGenres=[...genreFilters.querySelectorAll('input:checked')].map(item=>item.value); renderMovies();
 }));
}
function renderMovies(){
 const filtered=movies.filter(movie=>{
  const matchesName=movie.title.toLocaleLowerCase('vi').includes(searchTerm.toLocaleLowerCase('vi'));
  const matchesGenre=selectedGenres.length===0||selectedGenres.some(genre=>movie.genres.includes(genre));
  return matchesName&&matchesGenre;
 });
 movieGrid.innerHTML=filtered.map(movie=>`<article class="movie-card" tabindex="0" role="button" data-id="${movie.id}" aria-label="Xem chi tiết ${movie.title}"><div class="poster-wrap"><img src="${movie.poster}" alt="Poster ${movie.title}" loading="lazy"><span class="genre-tag">${movie.genres[0]}</span></div><div class="movie-info"><h3>${movie.title}</h3><span class="movie-year">${movie.year}</span></div></article>`).join('');
 resultCount.textContent=`Hiển thị ${filtered.length} / ${movies.length} bộ phim`;
 emptyState.hidden=filtered.length!==0;
 movieGrid.querySelectorAll('.movie-card').forEach(card=>{
  const open=()=>showMovieDetail(Number(card.dataset.id));
  card.addEventListener('click',open);card.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();open();}});
 });
}
function debounce(callback,delay){let timer;return (...args)=>{clearTimeout(timer);timer=setTimeout(()=>callback(...args),delay);};}
const handleSearch=debounce(value=>{searchTerm=value.trim();renderMovies();},400);
searchInput.addEventListener('input',event=>handleSearch(event.target.value));
function showMovieDetail(id){
 const movie=movies.find(item=>item.id===id);if(!movie)return;
 document.getElementById('modalPoster').src=movie.poster;
 document.getElementById('modalPoster').alt=`Poster ${movie.title}`;
 document.getElementById('modalTitle').textContent=movie.title;
 document.getElementById('modalMeta').textContent=`${movie.year} · ${movie.genres.join(' / ')}`;
 document.getElementById('modalDescription').textContent=movie.description;
 document.getElementById('modalDirector').textContent=movie.director;
 document.getElementById('modalCast').textContent=movie.cast;
 document.getElementById('modalGenres').textContent=movie.genres.join(', ');
 modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
}
function closeMovieModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}
document.getElementById('closeModal').addEventListener('click',closeMovieModal);
modal.addEventListener('click',event=>{if(event.target.dataset.close==='true')closeMovieModal();});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMovieModal();});
document.getElementById('clearFilters').addEventListener('click',()=>{selectedGenres=[];searchTerm='';searchInput.value='';genreFilters.querySelectorAll('input').forEach(input=>input.checked=false);renderMovies();});
const themeToggle=document.getElementById('themeToggle');
function setTheme(isDark){document.body.classList.toggle('dark-mode',isDark);themeToggle.innerHTML=isDark?'☀ <span>Giao diện</span>':'☾ <span>Giao diện</span>';localStorage.setItem('movieDiscoveryTheme',isDark?'dark':'light');}
setTheme(localStorage.getItem('movieDiscoveryTheme')==='dark');
themeToggle.addEventListener('click',()=>setTheme(!document.body.classList.contains('dark-mode')));
createGenreFilters();renderMovies();
