import './Error.css';

interface ErrorProps {
  message?: string;
}

export const Error = ({ message = 'Произошла ошибка' }: ErrorProps) => {
  return (
    <div className="error">
      <p className="error__message">{message}</p>
    </div>
  );
};

