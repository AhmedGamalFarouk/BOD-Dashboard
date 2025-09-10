import React from 'react';

const Card = React.forwardRef(({ className = '', children, ...props }, ref) => {
  const baseClasses = 'rounded-xl border border-border bg-background text-foreground shadow-soft p-1';
  const combinedClasses = `${baseClasses} ${className}`.trim();

  return (
    <div ref={ref} className={combinedClasses} {...props}>
      {children}
    </div>
  );
});

const CardHeader = React.forwardRef(({ className = '', children, ...props }, ref) => {
  const baseClasses = 'flex flex-col space-y-2 px-8 py-6';
  const combinedClasses = `${baseClasses} ${className}`.trim();

  return (
    <div ref={ref} className={combinedClasses} {...props}>
      {children}
    </div>
  );
});

const CardTitle = React.forwardRef(({ className = '', children, ...props }, ref) => {
  const baseClasses = 'text-2xl font-semibold leading-tight tracking-tight mb-1';
  const combinedClasses = `${baseClasses} ${className}`.trim();

  return (
    <h3 ref={ref} className={combinedClasses} {...props}>
      {children}
    </h3>
  );
});

const CardDescription = React.forwardRef(({ className = '', children, ...props }, ref) => {
  const baseClasses = 'text-sm text-muted-foreground leading-relaxed mt-1';
  const combinedClasses = `${baseClasses} ${className}`.trim();

  return (
    <p ref={ref} className={combinedClasses} {...props}>
      {children}
    </p>
  );
});

const CardContent = React.forwardRef(({ className = '', children, ...props }, ref) => {
  const baseClasses = 'px-8 py-6 pt-2';
  const combinedClasses = `${baseClasses} ${className}`.trim();

  return (
    <div ref={ref} className={combinedClasses} {...props}>
      {children}
    </div>
  );
});

const CardFooter = React.forwardRef(({ className = '', children, ...props }, ref) => {
  const baseClasses = 'flex items-center px-8 py-6 pt-4';
  const combinedClasses = `${baseClasses} ${className}`.trim();

  return (
    <div ref={ref} className={combinedClasses} {...props}>
      {children}
    </div>
  );
});

Card.displayName = 'Card';
CardHeader.displayName = 'CardHeader';
CardTitle.displayName = 'CardTitle';
CardDescription.displayName = 'CardDescription';
CardContent.displayName = 'CardContent';
CardFooter.displayName = 'CardFooter';

export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter };
export default Card;