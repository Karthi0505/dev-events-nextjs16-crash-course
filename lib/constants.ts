export interface Event {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

export const events: Event[] = [
  {
    title: "CES 2027",
    image: "/images/event1.png",
    slug: "ces-2027",
    location: "Las Vegas, Nevada",
    date: "January 2027",
    time: "9:00 AM",
  },
  {
    title: "FOSDEM 2027",
    image: "/images/event2.png",
    slug: "fosdem-2027",
    location: "Brussels, Belgium",
    date: "February 2027",
    time: "9:00 AM",
  },
  {
    title: "PyCon US 2027",
    image: "/images/event3.png",
    slug: "pycon-us-2027",
    location: "United States",
    date: "May 2027",
    time: "9:00 AM",
  },
  {
    title: "React Summit 2027",
    image: "/images/event4.png",
    slug: "react-summit-2027",
    location: "Amsterdam, Netherlands",
    date: "June 2027",
    time: "9:00 AM",
  },
  {
    title: "ETHGlobal Hackathon",
    image: "/images/event5.png",
    slug: "ethglobal-hackathon",
    location: "Online",
    date: "2027",
    time: "All day",
  },
  {
    title: "KubeCon + CloudNativeCon North America 2027",
    image: "/images/event6.png",
    slug: "kubecon-cloudnativecon-na-2027",
    location: "North America",
    date: "November 2027",
    time: "9:00 AM",
  },
];