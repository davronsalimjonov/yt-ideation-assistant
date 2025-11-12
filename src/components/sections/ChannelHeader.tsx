export function ChannelHeader({ id, title }: { id: string; title?: string }) {
  return (
    <div className="space-y-1">
      <h2 className="text-2xl font-semibold">Channel</h2>
      <p className="text-sm text-gray-700">
        <span className="font-medium">ID:</span> {id}
        {title && (
          <span className="ml-2">
            (<span className="font-medium">{title}</span>)
          </span>
        )}
      </p>
    </div>
  );
}
