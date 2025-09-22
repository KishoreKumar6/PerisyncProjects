{talent.map((item, index) => (
  <div key={index}>
    <div className="flex">
      {Array.from({ length: item.stars }, (_, i) => (
        <Star key={i} color="yellow" />
      ))}
    </div>
    <p>{item.description}</p>
    <p>{item.person} - {item.role}, {item.country}</p>
  </div>
))}
