# WEB1 - HTML & Internet

- 목표: 프로젝트, 원시 웹 페이지를 만들고 배포하기
- [My Web Study Note](https://inflearn-example.netlify.app/)
- [Redactor](https://inflearn-editor.netlify.app/)

## CSR과 SSR

### CSR(Client-side rendering)

- 클라이언트(브라우저)에서 JavaScript를 사용하여 화면을 그리는 방법이다.
- 서버는 최소한의 초기 페이지 구조와 JavaScript 파일을 전달한다. 데이터 요청(API 호출)과 DOM 조작은 브라우저가 담당한다.
- 사용자 경험(UX)의 강점을 갖는다. 새로고침 없이 필요한 부분만 동적으로 변경한다.
- 렌더링을 클라이언트가 담당하여 서버 부하가 적다.
- 빠른 상호 작용, 페이지 전환이 중요할 때 사용한다.
  - 예) 관리자 페이지, 대시보드, SPA(Single Page Application)
  - 대표 기술) React, Vue, Angular

### SSR(Server-side rendering)

- 서버에서 페이지를 완성하여 클라이언트에 전달하는 방법이다.
- 서버가 필요한 데이터를 모두 조회하고, 완성된 페이지를 생성하여 브라우저에 응답한다.
- 완성된 페이지를 바로 받아 사용자가 빠르게 내용을 확인할 수 있다.
- 내용이 이미 채워져 있기 때문에 SEO에 유리하다.
- 내용이 중심인 서비스에 적합하다.
  - 예) 뉴스, 블로그, 쇼핑몰
  - 대표 기술) Next.js, Nuxt.js, JSP

### 참고 자료

- [MDN Web Docs 'Client-side rendering (CSR)'](https://developer.mozilla.org/en-US/docs/Glossary/CSR)
- [MDN Web Docs 'Server-side rendering (SSR)'](https://developer.mozilla.org/en-US/docs/Glossary/SSR)
