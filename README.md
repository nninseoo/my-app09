# 📅 React 일정 관리 앱 (Calendar & Todo App)

React와 순수 CSS만을 사용하여 제작한 커스텀 달력 및 일정 관리 애플리케이션입니다. 
외부 라이브러리(예: `react-calendar`)에 의존하지 않고 JavaScript의 `Date` 객체를 활용해 달력 시스템을 밑바닥부터 직접 구현했습니다.

<img src="https://github.com/user-attachments/assets/620cb13a-eaa9-4e37-bdaf-286c61ec768b.gif" width="500" />
<br/>

## 🚀 주요 기능 (Features)

### 1. 커스텀 달력 구현
* **자동 날짜 계산**: `Date` 객체를 활용해 매월 1일의 요일과 마지막 날짜를 계산하여 동적으로 달력을 렌더링합니다.
* **월 이동**: [◀], [▶] 버튼을 통해 이전 달과 다음 달로 손쉽게 이동할 수 있습니다.
* **시각적 피드백**: 
  * 오늘 날짜 텍스트 강조.
  * 사용자가 선택한 날짜 하이라이트 (파란색 배경).
  * **일정이 있는 날짜 하단에 빨간 점(Dot) 표시**.

### 2. 일정 관리 (CRUD)
* **일정 추가**: 달력에서 날짜를 선택하고 입력창에 텍스트를 입력해 일정을 등록할 수 있습니다. (Enter 키 지원)
* **상태 토글**: 완료된 일정은 체크 버튼을 눌러 취소선 처리(Done)를 할 수 있습니다.
* **일정 삭제**: 불필요한 일정은 삭제 버튼을 통해 제거합니다.

### 3. 데이터 그룹화 및 정렬
* `Array.prototype.reduce()`를 활용하여, 추가된 전체 일정 데이터를 **같은 날짜끼리 묶어서(Grouping)** 화면 우측에 표시합니다.
* 날짜순으로 오름차순 정렬하여 일정을 보기 쉽게 제공합니다.

### 4. 반응형 레이아웃 (Responsive Web)
* Flexbox를 활용하여 데스크탑에서는 좌(달력) 우(일정) 분할 레이아웃을 제공합니다.
* 화면 너비가 800px 이하인 모바일/태블릿 환경에서는 Media Query를 통해 상하 배치로 자연스럽게 변환됩니다.

<br/>

## 🛠 기술 스택 (Tech Stack)

* **Frontend**: React (Functional Components, Hooks)
* **Styling**: Vanilla CSS (Flexbox, Media Queries)
* **Language**: JavaScript (ES6+)

<br/>

## 💡 핵심 학습 개념 (Key Learnings)

* **React Hooks**: `useState`를 활용한 단일 진실 공급원(Single Source of Truth) 기반의 상태 관리 (선택된 날짜, 전체 일정 목록 등).
* **Array Methods**: `map`, `filter`, `reduce`, `some` 등 자바스크립트 배열 메서드의 실용적인 활용.
* **Conditional Rendering**: 삼항 연산자와 논리 연산자(`&&`)를 활용한 조건부 클래스 부여 및 UI 렌더링.
* **Immutability**: 리액트 상태 업데이트 시 전개 연산자(`...`)와 `map`, `filter`를 사용하여 불변성(Immutability)을 유지하는 방법.

<br/>

## 💻 실행 방법 (Getting Started)

```bash
# 1. 저장소 클론 (Clone the repository)
git clone [https://github.com/](https://github.com/)[nninseoo]/[my-app09].git

# 2. 프로젝트 폴더로 이동 (Navigate to directory)
cd [my-app09]

# 3. 패키지 설치 (Install dependencies)
npm install

# 4. 앱 실행 (Start the app)
npm start
