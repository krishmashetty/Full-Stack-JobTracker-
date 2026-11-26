import { Loader2 } from 'lucide-react';

const Loading = ({ message = 'Loading...', fullPage = false }) => {
  return (
    <div className={fullPage ? 'loading-fullpage' : 'loading-inline'} role="status" aria-live="polite">
      <Loader2 className="loading-spinner" size={fullPage ? 36 : 26} />
      <p className="loading-text">{message}</p>
    </div>
  );
};

export default Loading;
