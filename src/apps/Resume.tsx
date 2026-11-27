import { Download, ExternalLink } from 'lucide-react'
import { profile } from '../data/profile'

export function Resume() {
  return (
    <div className="resume">
      <div className="resume-toolbar">
        <span>Aarav_Shrivastav_Resume.pdf</span>
        <div>
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer">
            <ExternalLink size={13} /> Open
          </a>
          <a href={profile.resumeUrl} download="Aarav_Shrivastav_Resume.pdf">
            <Download size={13} /> Download
          </a>
        </div>
      </div>
      <iframe src={`${profile.resumeUrl}#view=FitH`} title="Aarav Shrivastav resume" />
    </div>
  )
}
