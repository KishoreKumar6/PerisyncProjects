import Link from "next/link";

const EventCards = ({ title, image, slug, location, time, date }) => {
  return (
    <Link href={`/events/${slug}`}>
      <img src={image} className="w-100 h-100" />
      <p> {title}</p>
      <p> {location}</p>
      <p> {time}</p>
      <p> {date}</p>
    </Link>
  );
};

export default EventCards;
