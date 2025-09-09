type Props = {
  description: string;
  file?: string;
};

export const ProductContent = ({ description, file }: Props) => (
  <div className="space-y-4">
    <p>{description}</p>
    {file && (
      <a href={file} target="_blank" className="text-blue-600 underline">
        View File
      </a>
    )}
  </div>
);
