(()=>{
// Dán link Google Drive vào giữa hai dấu nháy của từng file
const LINKS={
  'slide-headgear-vr.pptx': 'https://canva.link/gapc99j7lwzmmig',
  'bao-cao-do-an.docx': 'https://docs.google.com/document/d/1taiCqz2bhu7CafFQUrNU7kZr1SJamQCH2qwGQNJ5t60/edit?tab=t.0',
  'bien-ban-tuan-1.docx': 'https://docs.google.com/document/d/1hNFwAqahB3HK1XbQcPwCGq9grSgmBXgtmg8ETNP1itM/edit?tab=t.frunpfk8w6go',
  'bien-ban-tuan-2.docx': 'https://docs.google.com/document/d/1tb3a0enhnKbKrEkicnl5jbADuBF-P7JeJrOr45Vq884/edit?tab=t.0',
  'bien-ban-tuan-3.docx': 'https://docs.google.com/document/d/1agEtLnMl-wFJhbNPkp2-bljnRcPOj8I32DgbMD6G1qk/edit?tab=t.0',
  'bien-ban-tuan-4.docx': 'https://docs.google.com/document/d/1Lirc55CS0ezuLdE0A_PgtdY1dlLnaPvgtmc4iK8hNUc/edit?tab=t.0#heading=h.wq1vs73mas8p',
  'bien-ban-tuan-5.docx': 'https://docs.google.com/document/d/1lwqv276aKGQrqcvYnOTK5lTHLxq2dKhugS6byVyGgjU/edit?tab=t.0',
  'bien-ban-tuan-6.docx': 'https://docs.google.com/document/d/1-WL5bp0z1zev0OIW0kbbgirwhDwJwLDlqQO4EVAUKPo/edit?tab=t.0#heading=h.umlasjjt4gnx',
  'bien-ban-tuan-8.docx': 'https://docs.google.com/document/d/1httbBEUSs1Bz7_ExnP0OeHiseJ6mdVHCk4eNWnnZysY/edit?tab=t.0#heading=h.8zyr9e600lqu',
};
const GANTT_LINK='https://docs.google.com/spreadsheets/d/1Oa4IBs2FkQtFfywCKkXzgIphSEAAzmRi/edit?rtpof=true&gid=1046605646#gid=1046605646';
const W=[{"w": 1, "g": ["Thảo luận và đề xuất các ý tưởng cho đồ án nhóm.", "Xây dựng mindmap nhằm hệ thống hóa, phân loại và làm rõ các ý tưởng đồ án.", "Phân chia công việc sơ lược cho các tuần tiếp theo nhằm tránh trễ hạn công việc do sự cố phát sinh.", "Thảo luận phác thảo ý tưởng thiết kế poster.", "Hoàn thiện các thông tin cần thiết phục vụ việc xây dựng website."]}, {"w": 2, "g": ["Hoàn thiện trang web và poster."]}, {"w": 3, "g": ["Hoàn thành poster, website, bảng kế hoạch.", "Lên ý tưởng kịch bản quay video.", "Hoàn thành việc quay video."]}, {"w": 4, "g": ["Rà soát và bổ sung bảng kế hoạch thực hiện dự án, phân chia công việc trên biểu đồ Gantt và hoàn thiện các biên bản họp nhóm của những tuần trước."]}, {"w": 5, "g": ["Rà soát và bổ sung bảng kế hoạch thực hiện dự án, hoàn thiện và thống nhất sơ đồ Gantt, đồng thời rà soát các biên bản họp nhóm của những tuần trước.", "Thảo luận và phân chia nhiệm vụ thuyết trình cho buổi báo cáo tuần 8, đảm bảo nội dung và trách nhiệm của từng thành viên được phân công rõ ràng."]}, {"w": 6, "g": ["Hoàn thành cuốn báo cáo.", "Thảo luận và viết đúng yêu cầu cho cuốn báo cáo.", "Hoàn thành định dạng cho tài liệu báo cáo và rà soát lại tài liệu để kiểm tra lỗi."]}, {"w": 8, "g": ["Đánh giá video dựa trên 4 tiêu chí (ý tưởng, thông điệp, nội dung thể hiện, kĩ thuật thể hiện và mức độ hoàn thiện sản phẩm)."]}];
const css=`.gantt{background:var(--card);border:2px solid var(--ink);padding:16px;overflow-x:auto}
.gr{display:grid;grid-template-columns:250px minmax(360px,1fr);gap:14px;align-items:center;padding:5px 0;font-size:13px;line-height:1.4}
.gr small{display:block;color:var(--muted)}.gantt h3{margin:14px 0 4px}
.lane{position:relative;height:18px;background:repeating-linear-gradient(90deg,var(--line) 0 1px,transparent 1px var(--week))}
.bar{position:absolute;top:2px;height:14px;background:var(--green);border-radius:3px;min-width:6px}
details{background:var(--card);border:2px solid var(--ink);margin-bottom:10px;padding:12px 18px}
summary{cursor:pointer;font:22px var(--hand)}details ul{margin:8px 0 12px;padding-left:20px}details .btn{display:inline-block;font-size:14px}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin:20px 0}
@media(max-width:720px){.steps{grid-template-columns:1fr}.gr{grid-template-columns:150px minmax(300px,1fr)}}`;
document.head.insertAdjacentHTML('beforeend',`<style>${css}</style>`);
const file=(href,label)=>LINKS[href]?`<a class="btn" href="${LINKS[href]}" target="_blank" rel="noopener">${label}</a>`:`<a class="btn" href="tai-lieu/${href}" download>${label}</a>`;
const card=(h,p)=>`<div class="box"><h3>${h}</h3><p>${p}</p></div>`;
const html=`<section id="project"><h2><span>Đồ án Headgear VR</span></h2>
<p>Dự án giáo dục an toàn giao thông cho học sinh THCS và THPT, kết hợp thực tế ảo (VR) và trí tuệ nhân tạo (AI).</p>
<div class="steps">${card('Nhập vai 3D','Trải nghiệm tình huống giao thông giả lập trong điều kiện được kiểm soát.')}${card('AI hướng dẫn','Phân tích hành vi, chỉ ra lỗi và gợi ý cách xử lý an toàn hơn.')}${card('Cảnh báo tức thời','Báo ngay lỗi như vượt đèn đỏ để người học rút kinh nghiệm.')}</div>
<div class="ctrl" style="justify-content:flex-start;flex-wrap:wrap">${file('slide-headgear-vr.pptx','Slide thuyết trình')}${file('bao-cao-do-an.docx','Cuốn báo cáo')}<a class="btn" href="${GANTT_LINK}" target="_blank" rel="noopener">Xem Gantt Chart</a></div></section>
<section id="video"><h2><span>Video trình bày sản phẩm</span></h2><iframe src="https://www.youtube-nocookie.com/embed/zGttj1--JCA" title="Video giới thiệu sản phẩm Headgear VR" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy" style="display:block;width:100%;aspect-ratio:16/9;border:2px solid var(--ink);margin:0 0 20px"></iframe><a class="btn" style="display:inline-block" href="https://www.youtube.com/watch?v=zGttj1--JCA" target="_blank" rel="noopener">Xem trên YouTube</a></section>`;
const meetings=`<h3>Biên bản họp</h3>${W.map(w=>`<details><summary>Tuần ${w.w}</summary><ul>${w.g.map(g=>`<li>${g}</li>`).join('')}</ul>${file(`bien-ban-tuan-${w.w}.docx`,'Xem biên bản')}</details>`).join('')}`;
const rec=document.getElementById('record');
rec.querySelector('h2 span').textContent='Hồ sơ nhóm';
rec.insertAdjacentHTML('beforebegin',html);
rec.insertAdjacentHTML('beforeend',`<div style="margin-top:24px">${meetings}</div>`);
const link=document.querySelector('nav a[href="#record"]');
link.textContent='Hồ sơ nhóm';
link.insertAdjacentHTML('beforebegin','<a href="#project">Đồ án</a><a href="#video">Video</a>');
})();