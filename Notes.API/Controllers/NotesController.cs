using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Notes.API.Data;
using Notes.API.Models.Entitites;

namespace Notes.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class NotesController : Controller
    {
        private readonly NotesDbContext _notesDbContext;
        public NotesController(NotesDbContext notesDbContext)
        {
            _notesDbContext = notesDbContext;
        }
        [HttpGet]
        public async Task<IActionResult> GetAllNotes()
        {
            return Ok(await _notesDbContext.Notes.ToListAsync());

        }
        [HttpGet]
        [Route("{id:Guid}")]
        [ActionName("GetNoteById")]
        public async Task<IActionResult> GetNoteById([FromRoute] Guid id)
        {
            //return Ok(await _notesDbContext.Notes.FirstOrDefaultAsync(x=>x.Id==id));
            //or
            var note = await _notesDbContext.Notes.FindAsync(id);
            if (note == null)
            {
                return NotFound();
            }
            return Ok(note);

        }
        [HttpPost]
        public async Task<IActionResult> AddNote([FromBody] Note noteRequest)
        {
            noteRequest.Id = Guid.NewGuid();
            await _notesDbContext.Notes.AddAsync(noteRequest);
            await _notesDbContext.SaveChangesAsync();
            return CreatedAtAction(nameof(GetNoteById), new { id = noteRequest.Id }, noteRequest); ;
        }
        [HttpPut]
        [Route("{id:Guid}")]
        public async Task<IActionResult> UpdateNote([FromRoute] Guid id, [FromBody] Note noteRequest)
        {
            var existingNote = await _notesDbContext.Notes.FindAsync(id);
            if (existingNote == null)
            {
                return NotFound();
            }
            existingNote.Title = noteRequest.Title;
            existingNote.Description = noteRequest.Description;
            existingNote.IsVisible = noteRequest.IsVisible;
            await _notesDbContext.SaveChangesAsync();
            return Ok(existingNote);
        }
        [HttpDelete]
        [Route("{id:Guid}")]
        public async Task<IActionResult> DeleteNote([FromRoute] Guid id)
        {
            var existingNote = await _notesDbContext.Notes.FindAsync(id);
            if (existingNote == null)
            {
                return NotFound();
            }
            _notesDbContext.Notes.Remove(existingNote);
            await _notesDbContext.SaveChangesAsync();
            return Ok();
        }
    }
}
