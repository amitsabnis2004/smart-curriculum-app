interface ClassDetailProps {
  params: {
    classId: string;
  };
}

export default function ClassDetail({ params }: ClassDetailProps) {
  return (
    <div>
      <h1>Class Detail</h1>
      <p>Class detail for class ID: {params.classId}</p>
    </div>
  );
}