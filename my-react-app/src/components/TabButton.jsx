function TabButton({ children, onHandleClick, isActive }) {
  // function handleClick() {
  //   console.log(`Clicked on ${children} tab!`);
  // }
  return (
    <li>
      <button className={isActive ? "active" : ""} onClick={onHandleClick}>
        {children}
      </button>
    </li>
  );
}

export default TabButton;
