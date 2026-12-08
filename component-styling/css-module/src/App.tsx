// import classNames from "classnames";    // [App.css] 글로벌 스타일
import classNames from "classnames/bind";  // [App.module.css] CSS 모듈
import styles from "./App.module.css";
import Child from "./components/Child";

export default function App() {
  const isActive = true;
  const cx = classNames.bind(styles);  // CSS 모듈

  return (
    <>
      {/* 글로벌 스타일 */}
      {/* <button className={classNames("btn", { "is-active": isActive })}>
        App Button
      </button> */}

      {/* CSS 모듈 */}
      <button className={cx({ btn: true, "is-active": isActive })}>
        App Button
      </button>
      <Child />
    </>
  );
}
