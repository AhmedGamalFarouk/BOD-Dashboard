import React from 'react';

const Input = React.forwardRef(({ 
  className = '', 
  type = 'text',
  error = false,
  disabled = false,
  label,
  helperText,
  errorMessage,
  leftIcon,
  rightIcon,
  ...props 
}, ref) => {
  const baseClasses = 'flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-colors duration-200';
  
  const errorClasses = error ? 'border-red-500 focus-visible:ring-red-500' : '';
  const iconPadding = leftIcon ? 'pl-10' : rightIcon ? 'pr-10' : '';
  
  const combinedClasses = `${baseClasses} ${errorClasses} ${iconPadding} ${className}`.trim();

  const inputElement = (
    <div className="relative">
      {leftIcon && (
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
          {leftIcon}
        </div>
      )}
      <input
        ref={ref}
        type={type}
        className={combinedClasses}
        disabled={disabled}
        {...props}
      />
      {rightIcon && (
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
          {rightIcon}
        </div>
      )}
    </div>
  );

  if (label || helperText || errorMessage) {
    return (
      <div className="space-y-2">
        {label && (
          <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
            {label}
          </label>
        )}
        {inputElement}
        {(helperText || errorMessage) && (
          <p className={`text-sm ${
            error ? 'text-red-500' : 'text-muted-foreground'
          }`}>
            {error ? errorMessage : helperText}
          </p>
        )}
      </div>
    );
  }

  return inputElement;
});

Input.displayName = 'Input';

export { Input };
export default Input;