using Application.Core;
using Application.Core.ViewModels.Identity;

namespace Application.App.Controllers
{
    public class RolesController(IRoleServices roleServices) : Controller
    {
        private readonly IRoleServices _roleServices = roleServices;

        // GET: RolesController
        public ActionResult Index()
        {
            return View(_roleServices.getAll());
        }

        // GET: RolesController/Details/5
        public ActionResult Details(int id)
        {
            return View();
        }

        // GET: RolesController/Create
        public ActionResult Create()
        {
            return View();
        }

        // POST: RolesController/Create
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<ActionResult> Create(RoleViewModel model)
        {
            if (!ModelState.IsValid)
                return View(model);
            try
            {
                var Result = await _roleServices.addAsync(model);
                if (!Result.Status)
                {
                    ModelState.AddModelError("Name", Result?.Message);
                    return View(model);
                }
                else
                {
                    TempData["success"] = Result.Message;
                    return RedirectToAction(nameof(Index));
                }
            }
            catch { return View(model); }
        }

        // GET: RolesController/Edit/5
        public ActionResult Edit(int id)
        {
            return View();
        }

        // POST: RolesController/Edit/5
        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult Edit(int id, IFormCollection collection)
        {
            try
            {
                return RedirectToAction(nameof(Index));
            }
            catch
            {
                return View();
            }
        }

        // GET: RolesController/Delete/5
        public ActionResult Delete(int id)
        {
            return View();
        }

        // POST: RolesController/Delete/5
        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult Delete(int id, IFormCollection collection)
        {
            try
            {
                return RedirectToAction(nameof(Index));
            }
            catch
            {
                return View();
            }
        }
    }
}
