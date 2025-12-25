import React from "react";

export default function HomePage(){
  return(
    <div className="card">
      <h1>קהילה שעוזרת – בכבוד ובאמונה</h1>
      <p>חיבור בין מבקשי עזרה, מתנדבים ועמותות – בלי לחשוף פרטים מזהים.</p>
      <button className="btn btn-primary">אני צריך עזרה</button>
      <button className="btn btn-secondary" style={{marginRight:".5rem"}}>אני רוצה לעזור</button>
    </div>
  );
}
