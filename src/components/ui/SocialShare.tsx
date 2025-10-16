'use client';

import {
    TwitterShareButton,
    LinkedinShareButton,
    FacebookShareButton,
    EmailShareButton,
    TwitterIcon,
    LinkedinIcon,
    FacebookIcon,
    EmailIcon,
} from 'react-share';

interface SocialShareProps {
  title: string;
  url: string;
  description?: string;
}

export function SocialShare({ title, url, description }: SocialShareProps) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-text-secondary mr-2">Share:</span>
        
        <TwitterShareButton url={url} title={title}>
          <TwitterIcon size={32} round />
        </TwitterShareButton>
        
        <LinkedinShareButton url={url}>
          <LinkedinIcon size={32} round />
        </LinkedinShareButton>
        
        <FacebookShareButton url={url}>
          <FacebookIcon size={32} round />
        </FacebookShareButton>
        
        <EmailShareButton url={url} subject={title} body={description}>
          <EmailIcon size={32} round />
        </EmailShareButton>
      </div>
    );
  }