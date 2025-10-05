import UploadForm from '@/components/UploadForm';

export default function UploadPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold text-white mb-8">Upload Video</h1>
      <UploadForm />
    </div>
  );
}