import dbConnect from '@/lib/mongodb';
import Enquiry from '@/models/Enquiry';

// Force dynamic rendering so we always get the latest data
export const dynamic = 'force-dynamic';

export default async function EnquiriesPage() {
    await dbConnect();
    // Fetch enquiries and sort by newest first
    const enquiries = await Enquiry.find({}).sort({ createdAt: -1 });

    return (
        <main className="min-h-screen bg-slate-950 text-white p-8">
            <div className="container mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold">Enquiries Received</h1>
                    <div className="text-slate-400">
                        Total: <span className="text-white font-bold">{enquiries.length}</span>
                    </div>
                </div>

                <div className="bg-slate-900 rounded-xl border border-white/10 overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/10 bg-slate-800/50">
                                <th className="p-4 font-semibold text-slate-300">Date</th>
                                <th className="p-4 font-semibold text-slate-300">Name</th>
                                <th className="p-4 font-semibold text-slate-300">Phone</th>
                                <th className="p-4 font-semibold text-slate-300">Exam Focus</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {enquiries.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="p-8 text-center text-slate-500">
                                        No enquiries found yet.
                                    </td>
                                </tr>
                            ) : (
                                enquiries.map((enquiry) => (
                                    <tr key={enquiry._id.toString()} className="hover:bg-white/5 transition-colors">
                                        <td className="p-4 text-slate-400 font-mono text-sm">
                                            {new Date(enquiry.createdAt).toLocaleString()}
                                        </td>
                                        <td className="p-4 font-medium">{enquiry.name}</td>
                                        <td className="p-4 text-slate-300">{enquiry.phone}</td>
                                        <td className="p-4">
                                            <span className={`px-2 py-1 rounded text-xs font-bold ${enquiry.exam === 'NEET (UG)'
                                                    ? 'bg-green-500/20 text-green-400'
                                                    : 'bg-blue-500/20 text-blue-400'
                                                }`}>
                                                {enquiry.exam}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </main>
    );
}
