export default function Post({ item }) {
  const id = item.id;
  if (item.id >= 1 && item.id <= 10) {
    return (
      <div
        style={{
          padding: " 24px 12px",
          borderRadius: "8px",
          border: "2px solid darkgreen",
        }}
      >
        <h2>ID : {item.id}</h2>
        <h3>Name : {item.name}</h3>
        <h4>E-mail : {item.email}</h4>
      </div>
    );
  } else if (item.id > 10 && item.id <= 20) {
    return (
      <div
        style={{
          padding: " 24px 12px",
          borderRadius: "8px",
          border: "2px solid red",
        }}
      >
        <h2>ID : {item.id}</h2>
        <h3>Name : {item.name}</h3>
        <h4>E-mail : {item.email}</h4>
      </div>
    );
  } else {
    return (
      <div
        style={{
          padding: " 24px 12px",
          borderRadius: "8px",
          border: "2px solid black",
        }}
      >
        <h2>ID : {item.id}</h2>
        <h3>Name : {item.name}</h3>
        <h4>E-mail : {item.email}</h4>
      </div>
    );
  }
}
