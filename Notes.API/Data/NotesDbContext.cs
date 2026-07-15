using Microsoft.EntityFrameworkCore;
using Notes.API.Models.Entitites;
using System.Data;

namespace Notes.API.Data
{
    public class NotesDbContext : DbContext
    {
        public NotesDbContext(DbContextOptions options) : base(options)
        {
        }

        public DbSet<Note> Notes {get; set;}
    }
}
