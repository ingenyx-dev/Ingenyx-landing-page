const samples=[
 ['데이터 암호화|Encryption','고객 데이터를 어떻게 보호하나요?|How is customer data protected?','저장된 고객 데이터는 AES-256으로 암호화하며, 전송 시 TLS 1.2 이상을 사용합니다.|We encrypt stored customer data with AES-256 and use TLS 1.2 or later in transit.','정보보호 정책 · 4쪽|Security policy · p. 4','“저장 시 AES-256, 외부 전송 시 TLS 1.2 이상을 적용한다.”|“Use AES-256 for storage and TLS 1.2 or higher for external transmission.”','보안팀|Security'],
 ['접근 권한|Access control','관리자 권한을 얼마나 자주 검토하나요?|How often is administrator access reviewed?','IT팀이 분기마다 관리자 권한을 검토하고 불필요한 권한을 회수합니다.|IT reviews admin access quarterly and revokes unnecessary permissions.','접근 관리 지침 · 8쪽|Access guidelines · p. 8','“IT팀은 매 분기 관리자 명단을 확인하고 불필요한 권한을 회수한다.”|“IT must review the administrator list each quarter and remove unneeded access.”','IT팀|IT'],
 ['백업 보관|Backups','계약 종료 후 백업은 언제 삭제되나요?|When are backups deleted after termination?','승인 자료에는 운영 데이터의 삭제 기한만 있습니다. 백업 삭제 기한은 인프라팀의 확인이 필요합니다.|The policy covers production data only. Infrastructure needs to confirm the backup deletion schedule.','데이터 관리 정책 · 6쪽|Data policy · p. 6','“계약 종료 후 30일 이내에 운영 데이터베이스에서 고객 데이터를 삭제한다.”|“Remove customer data from the production database within 30 days of termination.”','인프라팀|Infrastructure']]
let current=0
const done=[false,false,false]
function update(){
 const count=done.filter(Boolean).length
 $('progress').style.setProperty('--progress',count*100/3+'%')
 $('progress').ariaLabel=count+tr('개 처리됨| reviewed')
 $('list').replaceChildren()
 samples.forEach(([name],i)=>{let b=document.createElement('button');b.textContent=tr(name)+(done[i]?(i===2?' …':' ✓'):'');b.setAttribute('aria-pressed',i===current);b.onclick=()=>{current=i;$('source').open=true;update();$('list').children[i].focus({preventScroll:true})};$('list').append(b)})
 const [cat,q,a,doc,quote,owner]=samples[current],gap=current===2,ok=done[current]
 for(let [id,str] of Object.entries({category:cat,question:q,answer:a,doc,quote,owner:'검토 · '+owner.replace('|','|Reviewer · '),status:gap?(ok?'확인 요청됨|Review requested':'근거 부족|Source missing'):(ok?'승인 완료|Approved':'검토 대기|In review'),approve:gap?(ok?'요청 취소|Undo request':'검토 요청|Request review'):(ok?'승인 취소|Undo approval':'답변 승인|Approve answer')}))$(id).textContent=tr(str)
 $('status').classList.toggle('done',ok)
}
$('approve').onclick=()=>{done[current]=!done[current];update()}
render()
