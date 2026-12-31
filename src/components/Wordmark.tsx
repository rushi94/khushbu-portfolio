/**
 * The name in spaced capitals. Hovering or focusing the link "selects" it like a layer in a
 * design tool: the letters spread, a frame snaps around them and a cursor tag flies in.
 */
export default function Wordmark() {
  return (
    <span className="wordmark">
      Khushbu <em>Patel</em>
      <span className="wordmark-frame" aria-hidden="true">
        <i /><i /><i /><i />
      </span>
      <span className="wordmark-tag" aria-hidden="true">UX/UI + Visual</span>
    </span>
  );
}
