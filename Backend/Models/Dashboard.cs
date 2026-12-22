namespace Backend.Models
{
    public class DashboardStats
    {
        public int TotalDonors { get; set; }
        public int DonorsToday { get; set; }
        public int TotalCollections { get; set; }
        public int CollectionsToday { get; set; }
        public int TestsPending { get; set; }
        public int TotalUnitsInStock { get; set; }
        public int CriticalRequests { get; set; }
        public int IssuedThisMonth { get; set; }
    }

    public class RecentDonor
    {
        public long DonorId { get; set; }
        public string? DonorCode { get; set; }
        public string? DonorName { get; set; }
        public string? BloodGroup { get; set; }
        public string? Phone { get; set; }
        public DateTime RegisteredAt { get; set; }
    }
}
