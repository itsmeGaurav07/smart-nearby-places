function RadiusFilter({ radius, setRadius }) {
  return (
    <div style={{ margin: "16px 0" }}>
      <label>
        Radius: <b>{radius} km</b>
      </label>
      <input
        type="range"
        min="1"
        max="20"
        step="1"
        value={radius}
        onChange={(e) => setRadius(Number(e.target.value))}
        style={{ width: "100%" }}
      />
    </div>
  );
}

export default RadiusFilter;
