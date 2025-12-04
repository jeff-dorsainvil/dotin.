interface FooterLink {
  label: string;
  path: string;
}

export const useFooterLinks = () => {
  // In a real application, this could fetch from an API or CMS
  return {
    links: [
      {
        label: 'Privacy Policy',
        path: '/privacy'
      },
      {
        label: 'Terms of Service',
        path: '/terms'
      },
      {
        label: 'Contact Us',
        path: '/contact'
      }
    ]
  };
}; 