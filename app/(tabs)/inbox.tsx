/**
 * Inbox tab — placeholder.
 *
 * Messaging (1:1 and group conversations, requests separated) lands in M3,
 * once the conversations endpoints exist. Nothing here is presented as
 * content.
 */
import { ScaffoldScreen } from '../../src/components/ScaffoldScreen';

export default function InboxScreen() {
  return <ScaffoldScreen routeName="(tabs)/inbox" title="Inbox" />;
}
