import { useState } from "react";
import { GoChevronDown, GoChevronUp } from "react-icons/go";

function ExpandablePanel({ children, header }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleClick = () => {
    setIsExpanded(!isExpanded);
  };
  return (
    <div className="border rounded mb-2">
      <div className="flex justify-between items-center p-2">
        <div className="flex flex-row items-center justify-between">
          {header}
        </div>
        <div onClick={handleClick} className="cursor-pointer">
          {isExpanded ? <GoChevronUp /> : <GoChevronDown />}
        </div>
      </div>
      {isExpanded && <div className="p-2 border-t">{children}</div>}
    </div>
  );
}

export default ExpandablePanel;
