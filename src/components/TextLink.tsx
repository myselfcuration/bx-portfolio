import type { ComponentPropsWithoutRef } from 'react';
import { Link, type LinkProps } from 'react-router';

type TextLinkProps = (ComponentPropsWithoutRef<'a'> & { to?: never }) | LinkProps;

export function TextLink({ className = '', ...props }: TextLinkProps) {
  const linkClass = `text-link ${className}`;
  return 'to' in props && props.to !== undefined
    ? <Link {...props} to={props.to} className={linkClass} />
    : <a {...props} className={linkClass} />;
}
