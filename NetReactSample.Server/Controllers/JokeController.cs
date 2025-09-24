using Microsoft.AspNetCore.Mvc;

namespace NetReactSample.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class JokeController : ControllerBase
    {
        private static readonly string[] Jokes = new[]
        {
            "Here goes a man...", 
            "A man goes...", 
            "Knock knock...",
        };

        [HttpGet(Name = "GetRandomJoke")]
        public async Task<IActionResult> Get()
        {
            await Task.Delay(500);
            string randomJoke = Jokes[new Random().Next(Jokes.Length)];

            return Ok(new
            {
                joke = randomJoke
            });
        }
    }
}
