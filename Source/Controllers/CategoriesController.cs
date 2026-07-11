namespace Application.App.Controllers
{
    public class CategoriesController : Controller
    {
        // GET: CategoryMaterialController
        public ActionResult Index()
        {
            return View();
        }

        // GET: CategoryMaterialController/Details/5
        public ActionResult Details(int? id)
        {
            return View();
        }

        // GET: CategoryMaterialController/Create
        public ActionResult Create()
        {
            return View();
        }

        // POST: CategoryMaterialController/Create
        [HttpPost]
        [ValidateAntiForgeryToken]
        public ActionResult Create(IFormCollection collection)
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

        // GET: CategoryMaterialController/Edit/5
        public ActionResult Edit(int id)
        {
            return View();
        }

        // POST: CategoryMaterialController/Edit/5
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

        // GET: CategoryMaterialController/Delete/5
        public ActionResult Delete(int id)
        {
            return View();
        }

        // POST: CategoryMaterialController/Delete/5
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
