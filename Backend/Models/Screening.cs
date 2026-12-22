namespace Backend.Models
{
    public class Screening
    {
        public long DonorHealthHistoryId { get; set; }
        public long? CenterId { get; set; }
        public long? DonorId { get; set; }
        public DateTime? VisitDate { get; set; }
        public decimal? WeightKg { get; set; }
        public decimal? Temperature { get; set; }
        public string? BloodPressure { get; set; }
        public decimal? Hemoglobin { get; set; }
        public int? PulseRate { get; set; }
        public string? Remarks { get; set; }
        public long? RecordedBy { get; set; }
        // Screening Result
        public string? Result { get; set; } // Eligible / Deferred
        // Deferral
        public string? DeferralReason { get; set; }
        public DateTime? DeferralUntil { get; set; }
    }
}