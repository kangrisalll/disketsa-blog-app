import React from "react";

const ContactLink = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="hover:underline"
  >
    {children}
  </a>
);

export default ContactLink;
