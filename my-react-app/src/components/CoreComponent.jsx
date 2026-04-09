function CoreComponents({ image, title, description }) {
  return (
    <div>
      <li>
        <img src={image} alt={title} />
        <h2>{title}</h2>
        <p>{description}</p>
      </li>
    </div>
  );
}

// function CoreComponents(props) {
//   return (
//     <div>
//       <li>
//         <img src={props.image} alt={props.title} />
//         <h2>{props.title}</h2>
//         <p>{props.description}</p>
//       </li>
//     </div>
//   );
// }

export default CoreComponents;
