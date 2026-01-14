using Crm.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace Crm.Api.Data
{
    public class CrmDbContext : DbContext
    {
        public CrmDbContext(DbContextOptions<CrmDbContext> options)
            : base(options)
        {
        }

        public DbSet<Customer> Customers { get; set; }
    }
}
