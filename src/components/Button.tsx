import type { ComponentPropsWithoutRef, Ref } from 'react';

type ButtonProps = ComponentPropsWithoutRef<'button'> & { ref?: Ref<HTMLButtonElement> };

export function Button({ className = '', type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={`button ${className}`} {...props} />;
}
