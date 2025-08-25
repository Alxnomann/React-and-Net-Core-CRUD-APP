using Backend.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using static System.Net.Mime.MediaTypeNames;
using System;

namespace Backendd.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PeopleController : ControllerBase
    {
        private readonly AppDbContext _context;

        public PeopleController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet] // Get data
        public async Task<IActionResult> GetPerson()
        {
            try
            {
                var userData = await _context.UserData.ToListAsync();
                return Ok(userData);
            }
            catch (Exception ex)
            {
                // Log the exception here if you have logging configured
                // _logger.LogError(ex, "Error adding person");

                return StatusCode(500, "An internal server error occurred"); // Fixed this line
            }

        }
        [HttpGet("{id}")]
        public async Task<IActionResult> GetPersonById(int id)
        {
            try
            {
                var userData = await _context.UserData.FindAsync(id);
                if(userData is null)
                {
                    return NotFound();
                }
                return Ok(userData);
            }
            catch (Exception ex)
            {
                // Log the exception here if you have logging configured
                // _logger.LogError(ex, "Error adding person");

                return StatusCode(500, "An internal server error occurred"); // Fixed this line
            }


        }
        [HttpPost] // Post data
        public async Task<IActionResult> AddPerson(Person p)
        {
            try
            {
                _context.UserData.Add(p);
                await _context.SaveChangesAsync();
                return Ok(p); // 200 OK
            }
            catch (Exception ex)
            {
                // Log the exception here if you have logging configured
                // _logger.LogError(ex, "Error adding person");

                return StatusCode(500, "An internal server error occurred"); // Fixed this line
            }

        }
        //Person is a DBset and UserData is Table Name
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdatePerson( Person p,int id)
        {
            try
            {
               if(id != p.Id)
                {
                    return BadRequest("Id is mismatches");
                }
                // Checks if a person with the given id actually exists in the database.
               //  How ?:
               //_context.People is the table of people in the database.
               //.AnyAsync(p => p.Id == id) asks the database: "Does any person (p) exist where their ID equals the one from the URL?" It returns true or false.
               //The!(NOT operator) in front means "if a person with this id does NOT exist...".
               //return NotFound(): If the person doesn't exist, it immediately sends back an HTTP 404 Not Found status code.
               // True id is exits update data
             if (! await _context.UserData.AnyAsync(p=>p.Id == id))
                {
                    return NotFound();
                }
                 _context.UserData.Update(p);
                await _context.SaveChangesAsync();
                return NoContent();

            }
            catch (Exception ex)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, ex.Message);
            }
        }
        [HttpDelete]
        public async Task<IActionResult> DeletePerson(int id)
        {
            try {
                var person = await _context.UserData.FindAsync(id);

                if (person == null)
                {
                    return NotFound();
                }
                _context.UserData.Remove(person);
                await _context.SaveChangesAsync();
                return NoContent(); // 204  Statuc code sucess
            }
            catch(Exception ex)
            {
                return StatusCode(StatusCodes.Status500InternalServerError, ex.Message);
            }
        }
    }
}
