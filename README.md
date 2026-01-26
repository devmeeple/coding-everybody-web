# 생활코딩 WEB 스터디

- 학습 자료
    - [생활코딩 - WEB](https://opentutorials.org/course/3083)
    - [『생활코딩! HTML+CSS+자바스크립트』](https://product.kyobobook.co.kr/detail/S000001766512)
    - [『생활코딩! Node.js 노드제이에스 프로그래밍』](https://product.kyobobook.co.kr/detail/S000001766459)
- 참여자: @devmeeple 혼자
- 배포: https://tubular-profiterole-fbf199.netlify.app/

스터디의 특징은 다음과 같다.

- 책의 내용을 그대로 따라 하지 않고 '나만의 프로젝트'를 구현한다.
- 가능한 커밋을 자주 하고 의미 있는 커밋 메시지를 작성한다.
- 학습 내용을 정리하고 n일차 완료 커밋에 태그를 사용한다.

## 목차

- 1일차. 나만의 도서관 index 만들기

## 1일차. 나만의 도서관 index 만들기

- 1960년, 초기 인터넷은 군사 목적으로 개발되어 소리소문 없이 사용했다.
- 1990년, 웹의 등장은 인터넷을 대중적으로 사용하는 시스템으로 변모하는 계기가 됐다.
- 웹 서버
    - 호스팅: Netlify를 사용한다.
    - 웹 서버 직접 운용하기: 학습 자료에서
      사용하는 [Web Server for Chrome](https://chromewebstore.google.com/detail/web-server-for-chrome/ofhbbkphhbklhfoeikjpcbhemlocgigb/related?hl=en)
      는 현재 지원하지 않는다. 따라서 JWebserver로 실습을 대체한다.

## MVP 기획

![Goodreads 참고](mvp-goodreads.png)

- 책 등록
    - 제목
    - 저자
    - 상태 (읽고 싶음 / 읽는 중 / 읽음)
- 상태별 분리
    - 전체
    - 읽고 싶은 책
    - 읽고 있는 책
    - 읽은 책
