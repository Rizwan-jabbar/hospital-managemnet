import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FaStar, FaUserCircle } from "react-icons/fa";
import { FiPlusCircle } from "react-icons/fi";

const ratingScale = [5, 4, 3, 2, 1];

function DoctorReviews({ doctorId, doctorName, canReview = false, initialReviews = [] }) {
    const normalizedId = doctorId?.toString() || "";
    const [reviews, setReviews] = useState(initialReviews);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ reviewerName: "", rating: "5", comment: "" });

    useEffect(() => {
        setReviews(initialReviews);
        setShowModal(false);
        setFormData({ reviewerName: "", rating: "5", comment: "" });
    }, [initialReviews, normalizedId]);

    useEffect(() => {
        if (showModal) document.body.style.overflow = "hidden";
        else document.body.style.overflow = "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [showModal]);

    const averageRating = useMemo(() => {
        if (!reviews.length) return "—";
        const avg = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
        return avg.toFixed(1);
    }, [reviews]);

    const handleInput = (event) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!formData.reviewerName.trim() || !formData.comment.trim()) return;

        const newReview = {
            id: `REV-${Date.now()}`,
            doctorId: normalizedId,
            reviewerName: formData.reviewerName.trim(),
            rating: Number(formData.rating),
            comment: formData.comment.trim(),
            createdAt: new Date().toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
            }),
        };

        setReviews((prev) => [newReview, ...prev]);
        setFormData({ reviewerName: "", rating: "5", comment: "" });
        setShowModal(false);
    };

    const closeModal = () => setShowModal(false);

    return (
        <motion.section
            className="mt-10 bg-white border border-gray-100 rounded-2xl shadow-lg p-6"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <p className="text-sm uppercase tracking-wide text-gray-500">Patient voices</p>
                    <h2 className="text-2xl font-semibold text-gray-900">Reviews for Dr. {doctorName}</h2>
                    <p className="text-sm text-gray-500">Average rating: <span className="font-semibold text-gray-900">{averageRating}</span> ({reviews.length || "No"} reviews)</p>
                </div>
                <button
                    type="button"
                    disabled={!canReview}
                    onClick={() => canReview && setShowModal(true)}
                    className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
                        canReview
                            ? "bg-indigo-600 text-white hover:bg-indigo-700"
                            : "bg-gray-200 text-gray-500 cursor-not-allowed"
                    }`}
                >
                    <FiPlusCircle className="text-lg" />
                    {canReview ? "Add Review" : "Login as user to review"}
                </button>
            </div>

            <div className="mt-8 grid gap-4">
                {reviews.length ? (
                    reviews.map((review) => (
                        <div key={review.id} className="border border-gray-100 rounded-2xl p-4 bg-gray-50">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <FaUserCircle className="text-3xl text-gray-400" />
                                    <div>
                                        <p className="font-semibold text-gray-900">{review.reviewerName}</p>
                                        <p className="text-xs uppercase tracking-wide text-gray-500">{review.createdAt}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1 text-amber-500">
                                    {Array.from({ length: 5 }).map((_, index) => (
                                        <FaStar key={index} className={index < review.rating ? "fill-current" : "text-gray-300"} />
                                    ))}
                                </div>
                            </div>
                            <p className="mt-3 text-sm text-gray-700 leading-relaxed">{review.comment}</p>
                        </div>
                    ))
                ) : (
                    <p className="text-sm text-gray-500">No reviews yet. Be the first to share your experience.</p>
                )}
            </div>

            {showModal && canReview && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.2 }}
                        className="relative w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
                    >
                        <button
                            type="button"
                            aria-label="Close review form"
                            onClick={closeModal}
                            className="absolute right-4 top-4 h-8 w-8 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200"
                        >
                            ×
                        </button>
                        <h3 className="mb-4 text-xl font-semibold text-gray-900">Share your experience</h3>
                        <motion.form onSubmit={handleSubmit} className="grid gap-4" initial={false}>
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label className="text-sm font-medium text-gray-600">Your Name</label>
                                    <input
                                        type="text"
                                        name="reviewerName"
                                        value={formData.reviewerName}
                                        onChange={handleInput}
                                        placeholder="Enter your name"
                                        className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-600">Rating</label>
                                    <select
                                        name="rating"
                                        value={formData.rating}
                                        onChange={handleInput}
                                        className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    >
                                        {ratingScale.map((rating) => (
                                            <option key={rating} value={rating}>{rating} Stars</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-600">Feedback</label>
                                <textarea
                                    name="comment"
                                    value={formData.comment}
                                    onChange={handleInput}
                                    rows={4}
                                    placeholder="Share your experience with this doctor"
                                    className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                />
                            </div>
                            <div className="flex items-center justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="rounded-xl border border-gray-200 px-5 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-100"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="rounded-xl bg-green-600 px-6 py-2 text-sm font-semibold text-white hover:bg-green-700"
                                >
                                    Submit Review
                                </button>
                            </div>
                        </motion.form>
                    </motion.div>
                </div>
            )}
        </motion.section>
    );
}

export default DoctorReviews;
