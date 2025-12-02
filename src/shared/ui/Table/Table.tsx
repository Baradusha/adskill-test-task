import type { ReactNode } from "react";
import "./Table.css";

interface TableProps {
  children: ReactNode;
  className?: string;
}

export const Table = ({ children, className = "" }: TableProps) => {
  return (
    <div className={`table-wrapper ${className}`}>
      <table className="table">{children}</table>
    </div>
  );
};
