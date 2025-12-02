import chevronIcon from "@assets/Chevron.svg";
import sortIcon from "@assets/Sort.svg";
import "./SortButton.css";

interface SortButtonProps {
  field: string;
  sortField: string | null;
  sortDirection: "asc" | "desc" | null;
  onSort: (field: string) => void;
  children: React.ReactNode;
}

export const SortButton = ({
  field,
  sortField,
  sortDirection,
  onSort,
  children,
}: SortButtonProps) => {
  const handleClick = () => {
    onSort(field);
  };

  const isActive = sortField === field;
  const direction = isActive ? sortDirection : null;

  return (
    <th onClick={handleClick} className="sort-button">
      <span className="sort-button__content">
        {children}
        <span
          className={`sort-button__icon ${
            isActive && `sort-button__icon--${direction}`
          }`}
        >
          <img
            src={isActive ? chevronIcon : sortIcon}
            alt=""
            className="sort-button__icon-img"
          />
        </span>
      </span>
    </th>
  );
};
