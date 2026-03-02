using Microsoft.AspNetCore.Mvc;

namespace PL_MVC.Controllers
{
    public class EmpleadoController : Controller
    {
        public IActionResult Empleado()
        {
            return View();
        }
    }
}
