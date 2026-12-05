export const books=[
 {id:'m1',title:'개념의 좌표',en:'Coordinate',sub:'중등 수학 개념서',course:'수학',grade:'중1',price:17000,theme:'lime',desc:'수와 연산부터 기본 도형까지, 개념을 그림과 예제로 익히는 수학 기본서입니다.'},
 {id:'e1',title:'문장의 구조',en:'Syntax',sub:'중등 영문법 기본서',course:'영어',grade:'중1',price:15000,theme:'blue',desc:'문장을 구성하는 기초 문법을 짧은 지문과 쓰기 연습으로 정리합니다.'},
 {id:'k1',title:'읽기의 결',en:'Passage',sub:'중등 국어 독해',course:'국어',grade:'중1',price:14500,theme:'pink',desc:'문학과 비문학의 핵심을 읽어 내는 힘을 기르는 주제별 독해 교재입니다.'},
 {id:'m2',title:'함수의 장면',en:'Function',sub:'중등 수학 유형서',course:'수학',grade:'중2',price:18000,theme:'blue',desc:'일차함수 그래프를 따라가며 개념과 문제 풀이를 함께 연습합니다.'},
 {id:'e2',title:'단어의 지도',en:'Lexicon',sub:'중등 영어 어휘',course:'영어',grade:'중2',price:14000,theme:'lime',desc:'주제별 어휘와 예문을 연결해 나만의 단어 지도를 만듭니다.'},
 {id:'k2',title:'표현의 온도',en:'Verse',sub:'중등 국어 문학',course:'국어',grade:'중2',price:15500,theme:'pink',desc:'작품 속 장면과 표현을 비교하며 문학 읽기를 연습합니다.'}
];
export const schools=[{id:'sol',name:'솔빛학원',ids:books.map(b=>b.id)},{id:'on',name:'온유수학학원',ids:['m1','m2']}];
export const won=n=>n.toLocaleString('ko-KR')+'원';
export const byId=id=>books.find(b=>b.id===id);
