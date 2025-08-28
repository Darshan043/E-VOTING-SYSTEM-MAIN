import React from 'react';

interface HeaderProps {
  title?: string;
  subtitle?: string;
  showStatus?: boolean;
}

const Header: React.FC<HeaderProps> = ({ 
  title = "RIT E-Voting System",
  subtitle = "Rajalakshmi Institute of Technology - Student Council Elections 2025",
  showStatus = true 
}) => {
  return (
    <header className="header">
      <div className="logo-section">
        <div className="logo">
          <img 
            src="https://images.crunchbase.com/image/upload/c_pad,f_auto,q_auto:eco,dpr_1/vvpaxqgzachzbzjg33u9" 
            alt="Rajalakshmi Institute of Technology Logo" 
            className="college-logo"
          />
        </div>
        <div className="header-content">
          <h1>{title}</h1>
          <p className="subtitle">{subtitle}</p>
          {showStatus && (
            <div className="election-status">
              <span className="status-indicator active"></span>
              <span>Elections Active</span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;