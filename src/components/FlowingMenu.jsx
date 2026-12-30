import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { gsap } from "gsap";
import "./FlowingMenu.css";

const REPEATS = 6;
const TAP_DELAY = 500; // ms the marquee plays on a phone before the page changes

function FlowingMenu({ items = [] }) {
  return (
    <div className="menu-wrap">
      <nav className="menu">
        {items.map((item) => (
          <MenuItem key={item.link} {...item} />
        ))}
      </nav>
    </div>
  );
}

function MenuItem({ link, text, image }) {
  const itemRef = React.useRef(null);
  const marqueeRef = React.useRef(null);
  const marqueeInnerRef = React.useRef(null);
  const timelineRef = React.useRef(null);
  const tapTimerRef = React.useRef(null);
  const navigate = useNavigate();

  // Park the marquee below the row. Percentages keep it hidden after a resize.
  React.useLayoutEffect(() => {
    gsap.set(marqueeRef.current, { y: 0, yPercent: 101 });
    gsap.set(marqueeInnerRef.current, { y: 0, yPercent: -101 });
    return () => {
      timelineRef.current?.kill();
      clearTimeout(tapTimerRef.current);
    };
  }, []);

  // Load the picture up front so it doesn't pop in on the first hover
  React.useEffect(() => {
    new Image().src = image;
  }, [image]);

  const closestEdge = (ev) => {
    const rect = itemRef.current.getBoundingClientRect();
    return ev.clientY - rect.top < rect.height / 2 ? -101 : 101;
  };

  // Stop whatever is still playing, so quick hovers never fight each other
  const newTimeline = () => {
    timelineRef.current?.kill();
    timelineRef.current = gsap.timeline({
      defaults: { duration: 0.6, ease: "expo" },
    });
    return timelineRef.current;
  };

  const show = (edge) => {
    const hidden =
      Math.abs(gsap.getProperty(marqueeRef.current, "yPercent")) > 100;
    const tl = newTimeline();
    // Only choose a new starting edge when fully hidden, otherwise it jumps
    if (hidden) {
      tl.set(marqueeRef.current, { yPercent: edge }, 0).set(
        marqueeInnerRef.current,
        { yPercent: -edge },
        0
      );
    }
    tl.to([marqueeRef.current, marqueeInnerRef.current], { yPercent: 0 }, 0);
  };

  const hide = (edge) => {
    newTimeline()
      .to(marqueeRef.current, { yPercent: edge }, 0)
      .to(marqueeInnerRef.current, { yPercent: -edge }, 0);
  };

  // Phones have no hover, so a tap plays the marquee and then opens the page
  const handleClick = (ev) => {
    if (!window.matchMedia("(hover: none)").matches) return;
    ev.preventDefault();
    if (tapTimerRef.current) return;
    show(closestEdge(ev));
    tapTimerRef.current = setTimeout(() => navigate(link), TAP_DELAY);
  };

  // Two identical halves: the loop restarts exactly where it began
  const half = (key) => (
    <div className="marquee__half" key={key}>
      {Array.from({ length: REPEATS }, (_, idx) => (
        <React.Fragment key={idx}>
          <span>{text}</span>
          <div
            className="marquee__img"
            style={{ backgroundImage: `url(${image})` }}
          />
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div className="menu__item" ref={itemRef}>
      <Link
        className="menu__item-link"
        to={link}
        onClick={handleClick}
        onMouseEnter={(ev) => show(closestEdge(ev))}
        onMouseLeave={(ev) => hide(closestEdge(ev))}
        onFocus={(ev) => ev.target.matches(":focus-visible") && show(101)}
        onBlur={() => hide(101)}
      >
        {text}
      </Link>
      <div className="marquee" ref={marqueeRef} aria-hidden="true">
        <div className="marquee__inner-wrap" ref={marqueeInnerRef}>
          <div className="marquee__inner">{["a", "b"].map(half)}</div>
        </div>
      </div>
    </div>
  );
}

export default FlowingMenu;
