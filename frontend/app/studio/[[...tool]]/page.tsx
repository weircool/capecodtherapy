import {metadata, viewport} from 'next-sanity/studio'
import StudioClient from './studio-client'

export {metadata, viewport}

export default function StudioPage() {
  return <StudioClient />
}
