import React, { useRef, useState, useEffect } from "react";
import { motion } from "motion/react";

interface TabItem {
  name: string;
  href: string;
}

interface SlideTabsProps {
  tabs: TabItem[];
  className?: string;
}

export const SlideTabs = ({ tabs, className = "" }: SlideTabsProps) => {
  const [position, setPosition] = useState({
    left: 0,
    width: 0,
    opacity: 0,
  });
  // State to track the currently selected tab, defaulting to the first tab (index 0)
  const [selected, setSelected] = useState(0);
  const tabsRef = useRef<(HTMLLIElement | null)[]>([]);

  // This effect runs when the component mounts or when the selected tab changes.
  // It calculates the position of the selected tab and sets the cursor.
  useEffect(() => {
    const selectedTab = tabsRef.current[selected];
    if (selectedTab) {
      const { width } = selectedTab.getBoundingClientRect();
      setPosition({
        left: selectedTab.offsetLeft,
        width,
        opacity: 1,
      });
    }
  }, [selected]);

  return (
    <ul
      onMouseLeave={() => {
        // When the mouse leaves the container, reset the cursor
        // to the position of the currently selected tab.
        const selectedTab = tabsRef.current[selected];
        if (selectedTab) {
            const { width } = selectedTab.getBoundingClientRect();
            setPosition({
                left: selectedTab.offsetLeft,
                width,
                opacity: 1,
            });
        }
      }}
      className={`relative mx-auto flex w-fit rounded-full border-2 border-black/10 bg-white/50 p-1 dark:border-white/10 dark:bg-slate-800/50 backdrop-blur-md ${className}`}
    >
      {tabs.map((tab, i) => (
         <Tab
            key={tab.name}
            ref={(el) => (tabsRef.current[i] = el)}
            setPosition={setPosition}
            onClick={() => {
              setSelected(i);
              window.location.href = tab.href;
            }}
          >
            {tab.name}
        </Tab>
      ))}

      <Cursor position={position} />
    </ul>
  );
};

// The Tab component is wrapped in forwardRef to accept a ref from its parent.
const Tab = React.forwardRef<
  HTMLLIElement,
  { children: React.ReactNode; setPosition: any; onClick: () => void }
>(({ children, setPosition, onClick }, ref) => {
  return (
    <li
      ref={ref}
      onClick={onClick}
      onMouseEnter={(e) => {
        if (!ref || typeof ref === 'function' || !ref.current) return;

        const { width } = ref.current.getBoundingClientRect();

        setPosition({
          left: ref.current.offsetLeft,
          width,
          opacity: 1,
        });
      }}
      className="relative z-10 block cursor-pointer px-3 py-1.5 text-xs uppercase text-white mix-blend-difference md:px-5 md:py-2 md:text-sm font-medium"
    >
      {children}
    </li>
  );
});

const Cursor = ({ position }: { position: any }) => {
  return (
    <motion.li
      animate={{
        ...position,
      }}
      className="absolute z-0 h-7 rounded-full bg-black dark:bg-white md:h-9"
    />
  );
};
